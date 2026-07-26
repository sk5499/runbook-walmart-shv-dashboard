/**
 * Convert date from Walmart MMDDYYYY to SHV DDMMYYYY.
 * Example: 08182026 -> 18082026
 */
export function convertDate(mmddyyyy) {
  const value = String(mmddyyyy ?? '').trim()
  if (value.length !== 8) return value

  const mm = value.slice(0, 2)
  const dd = value.slice(2, 4)
  const yyyy = value.slice(4, 8)

  return `${dd}${mm}${yyyy}`
}

/**
 * Parse weight string to integer pounds.
 * Example: "33,980 lbs" -> 33980
 */
export function parseWeight(wgt) {
  if (wgt == null || wgt === '') return 0

  const cleaned = String(wgt)
    .replace(/,/g, '')
    .replace(/\s*(lbs|LBS)\s*/gi, '')
    .trim()

  return parseInt(cleaned, 10) || 0
}

/**
 * Map Walmart mode to SHV equipment_type.
 * Ambient -> Dry Van 53'
 * Freeze / Refrigerated -> Reefer 53'
 * Fresh -> Fresh (SOR may reject; real API response is shown)
 */
export function mapEquipmentType(mode) {
  const normalized = String(mode ?? '')
    .trim()
    .toUpperCase()

  const mapping = {
  AMBIENT: "Dry Van 53'",
  FREEZE: "Reefer 53'",
  FREEZER: "Reefer 53'",
  REFRIGERATED: "Reefer 53'",
  FRESH: "Reefer 53'",
}

  return mapping[normalized] ?? String(mode ?? '').trim()
}

/**
 * Map a single Walmart tender record to SHV SOR load format.
 */
export function mapWalmartToShv(tender) {
  return {
    load_number: String(tender.load_no ?? '').trim(),
    bol_number: String(tender.frt_ord_no ?? '').trim(),
    shipper_name: String(tender.shipper_nm ?? '').trim(),
    origin_city: String(tender.orig_city ?? '').trim(),
    origin_state: String(tender.orig_st ?? '').trim(),
    destination_city: String(tender.dest_city ?? '').trim(),
    destination_state: String(tender.dest_st ?? '').trim(),
    ship_date: convertDate(tender.shp_dt),
    delivery_date: convertDate(tender.del_dt),
    weight: parseWeight(tender.wgt),
    equipment_type: mapEquipmentType(tender.mode),
  }
}

export function sanitizeTenders(tenders = []) {
  return tenders
    .map(mapWalmartToShv)
    .filter((load) => load.load_number)
}
