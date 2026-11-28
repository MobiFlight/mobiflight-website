// Query parameters that partners use to track referrals from our site
const referralParams = ["ref", "sca_ref", "utm_source", "aff", "affiliate"]

/**
 * True for links that carry a partner referral code, such as `?ref=mobiflight`.
 * Search engines expect these to be marked `rel="sponsored"`.
 */
export function isReferralLink(url: string | undefined): boolean {
  if (!url) return false
  try {
    const { searchParams } = new URL(url)
    return referralParams.some((param) => searchParams.has(param))
  } catch {
    // relative or invalid URL: one of our own pages
    return false
  }
}

/** `rel` for a link: sponsored for referral links, nothing otherwise */
export function relFor(url: string | undefined): string | undefined {
  return isReferralLink(url) ? "sponsored noopener" : undefined
}
