import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import Fastify, { type FastifyInstance } from 'fastify';
import sensible from '@fastify/sensible';
import type { Pool } from 'pg';
import type { SenderAuthService } from '@cheque/notify';
import { mapPolicy, registerOrganizationRoutes } from '../src/organization-service.js';

describe('organization policy responses', () => {
  let app: FastifyInstance;
  let policy: Record<string, unknown> | null;

  beforeEach(async () => {
    policy = {
      approval_threshold_stroops: '0',
      approvers_required: 1,
      self_approval_allowed: false,
      claim_expiry_days: 14,
      updated_at: new Date('2027-01-01T10:29:30.236Z'),
    };
    const now = new Date('2027-01-01T10:29:30.236Z');
    const pool = {
      query: async (sql: string, args: unknown[] = []) => {
        let rows: Record<string, unknown>[];
        if (sql.includes('SELECT role FROM organization_members')) {
          rows = args[1] === 'owner' ? [{ role: 'OWNER' }] : [];
        } else if (sql.includes('FROM organization_members')) {
          rows = [{ user_id: 'owner', role: 'OWNER', status: 'ACTIVE', created_at: now, email: 'owner@example.com', name: 'Owner' }];
        } else if (sql.includes('FROM organizations ')) {
          rows = [{ id: 'org', name: 'Example Company', slug: 'example', network: 'TESTNET', created_at: now }];
        } else if (sql.includes('FROM organization_policies')) {
          rows = policy ? [{ ...policy }] : [];
        } else if (sql.includes('FROM organization_invitations')) {
          rows = [];
        } else if (sql.includes('UPDATE organization_policies') && policy) {
          policy = {
            ...policy,
            approval_threshold_stroops: args[0],
            approvers_required: args[1],
            self_approval_allowed: args[2],
            claim_expiry_days: args[3],
          };
          rows = [{ ...policy }];
        } else if (sql.includes('INSERT INTO audit_events')) {
          rows = [];
        } else {
          throw new Error('Unexpected query: ' + sql);
        }
        return { rows, rowCount: rows.length };
      },
    } as unknown as Pool;
    app = Fastify();
    await app.register(sensible);
    registerOrganizationRoutes({
      app,
      pool,
      authService: {
        verifyAccessToken: (token: string) => ({ sub: token }),
      } as unknown as SenderAuthService,
    });
    await app.ready();
  });

  afterEach(async () => {
    await app.close();
  });

  const get = (url: string, user = 'owner') =>
    app.inject({ method: 'GET', url, headers: { authorization: 'Bearer ' + user } });

  it.each(['0', '25000000', '9223372036854775807'])(
    'returns the team and the exact approval threshold %s as a string',
    async (threshold) => {
      policy!.approval_threshold_stroops = threshold;
      const detail = await get('/organizations/org');
      expect(detail.statusCode).toBe(200);
      expect(detail.json().members).toMatchObject([{ userId: 'owner', role: 'OWNER', name: 'Owner' }]);
      expect(detail.json().policy).toEqual({
        approvalThresholdStroops: threshold,
        approversRequired: 1,
        selfApprovalAllowed: false,
        claimExpiryDays: 14,
        updatedAt: String(policy!.updated_at),
      });
      const separate = await get('/organizations/org/policies');
      expect(separate.statusCode).toBe(200);
      expect(separate.json().policy).toEqual(detail.json().policy);
      expect(mapPolicy(policy!).approvalThresholdStroops).toBe(BigInt(threshold));
    },
  );

  it('returns a string threshold after saving approval settings', async () => {
    const saved = await app.inject({
      method: 'PATCH',
      url: '/organizations/org/policies',
      headers: { authorization: 'Bearer owner' },
      payload: { approvalThresholdStroops: '999999999999999999', approversRequired: 2 },
    });
    expect(saved.statusCode).toBe(200);
    expect(saved.json().policy).toMatchObject({
      approvalThresholdStroops: '999999999999999999',
      approversRequired: 2,
    });
    const detail = await get('/organizations/org');
    expect(detail.json().policy).toEqual(saved.json().policy);
  });

  it('keeps a missing policy as null and hides the workspace from non-members', async () => {
    policy = null;
    const detail = await get('/organizations/org');
    expect(detail.statusCode).toBe(200);
    expect(detail.json().policy).toBeNull();
    expect((await get('/organizations/org', 'stranger')).statusCode).toBe(404);
  });
});
