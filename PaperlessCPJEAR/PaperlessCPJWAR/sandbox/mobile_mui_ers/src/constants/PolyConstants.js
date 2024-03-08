


// Shielding Poly Constants 
// UATUAT-1366
// Poly XREF Sign Off when Bay Design Status = FR. Must be AP for sign off
// Should be bayStatus = AP allow through.  For testing we need to allow through on blanks and use comment field for now
export const INIT_ALLOWED_BAY_STATUS = 'AP';
// export const INIT_ALLOWED_BAY_STATUS = 'FR';   //TODO:  make blank to allow through for now