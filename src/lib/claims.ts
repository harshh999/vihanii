/**
 * Gated product, quality and ownership claims.
 * Flip `confirmed: true` once verified by the owner; until then UI renders "On request".
 */
export interface Claim {
  value: string;
  confirmed: boolean;
}

export const CLAIMS = {
  // TODO: confirm virgin PP resin claim
  virginResin: {
    value: "100% Virgin PP Resin",
    confirmed: false,
  },
  // TODO: confirm ISO 9001 / FSSC 22000 alignment
  qualitySystems: {
    value: "ISO 9001 / FSSC 22000 aligned",
    confirmed: false,
  },
  // TODO: confirm UN certification availability
  unCertified: {
    value: "UN certified",
    confirmed: false,
  },
  // TODO: confirm clean-room packaging facilities
  cleanRoom: {
    value: "Clean-room packaging facilities",
    confirmed: false,
  },
  // TODO: confirm UV stabilisation KLY range
  uvRange: {
    value: "200 to 1,200 KLY",
    confirmed: false,
  },
  // TODO: confirm whether every lot is audited
  lotAudited: {
    value: "Every lot audited",
    confirmed: false,
  },
  // TODO: confirm drop and cyclic load rig tests
  dropCyclicRig: {
    value: "Drop and cyclic load rig tests",
    confirmed: false,
  },
  // TODO: confirm owned factory vs manufacturing partners
  ownership: {
    value: "our manufacturing network",
    confirmed: true,
  },
} as const satisfies Record<string, Claim>;

export function resolveClaim(claim: Claim, fallback = "On request"): string {
  return claim.confirmed ? claim.value : fallback;
}
