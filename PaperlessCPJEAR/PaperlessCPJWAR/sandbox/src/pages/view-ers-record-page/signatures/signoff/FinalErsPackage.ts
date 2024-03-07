import { FIT_SHIP_SHOP, FIT_SHIP_WELD_OQE, FIT_SHOP_WELD_OQE, P1_FIT, P1_POSTTACK, P1_TACK, P1_WELDINT_OR_FINAL, P1_WELDROOT } from '../../../../constants/Strings';
import { RoutingTypeOqe, SignatureWithOQESAndFiller } from '../../../../model';

// Rev Used – go to last Fitter signoff and find the drawing rev from OQE.
// Weld Proc Rev – Motherhood rev.  Go to last Tack signoff and get the motherhood rev.
// Fitter Badge – find the last Post Tack get the last signer badge.
// Welder Badger (could be more than 6) – all distinct badges of welders.  Rtgs include Tack, Root, Weld Int or Final
// Root NDT – For P2, write back “5X”.
// Final NDT – For P2, write back “VT”.
// Final VT NDT – For P2, write back “VT”.
// Final Inspection Badge – Find last routing signature badge for Final NDT.
// NDT Disposition – if Final NDT then use “A”.  But if prior to Cut Chit then “R” if current routing step is Final NDT.  For any other routing use blank.  Note, prior to Cut Chit, need to do a Partial Sign to ERS.  Note Cut Chit results in that other status field as being DEPROGRESSED
// ID OK – Final NDT oqe ID OK value  Y or N
// ID Accessibility – add percent real number to OQE for Final NDT but this does not get written back to ERS.
// NDT Disposition Date – Add new OQE to enter the date when NDT was performed.  Write back that date to ERS.   Final NDT.  (Entered 02/19/2021 but saved as 02/19/21 in Desktop.)
// Sold Date – date when Final NDT was signed.  (Entered 02/19/2021 but saved as 02/19/21 in Desktop.)
// Filler Material 1 – for BW this is the consumable insert MIC Number from FIT.  For non-BW, this is the first Filler Mic from TACK routing step.
// Compl Loc – (C or K or S or H or R or N), - fyi we currently have FIT routing 2 OQEs ship or shop (ship joint or shop joint), location (Groton, Q.P., NNS, or Other). If shop and Q.P. then value should be K.  If Ship and Q.P. then value should be C (cylinder).  If Groton then S for shop and H for ship.  If NNS, if ship then value should be R and shop the value should be N.  Remove Other from selection for P2 scenarios.
// GT 6 – if the distinct welders is more than 6, then the value must be Y otherwise N.

//Welder Badger (could be more than 6) – all distinct badges of welders.  Rtgs include Tack, Root, Weld Int or Final
const getAllWeldIntOrFinalSigns = (allCPJSignatures: SignatureWithOQESAndFiller[]): string[] => {
  const allWelderBadges: string[] = [];

  //Filter out Tack signatures
  const tackSignatures = allCPJSignatures.filter((s) => (s.signature.signType === 'P' || s.signature.signType === 'S') && s.signature.kicked !== 'K' && s.signature.routingType === P1_TACK);

  //Build the list of all welder signature badges
  if (tackSignatures) {
    tackSignatures.map((s) => {
      allWelderBadges.push(s.signature.badge);
    });
  }

  //Filter out Weld Root signatures
  const weldRootSignatures = allCPJSignatures.filter((s) => (s.signature.signType === 'P' || s.signature.signType === 'S') && s.signature.kicked !== 'K' && s.signature.routingType === P1_WELDROOT);

  //Build the list of all welder signature badges
  if (weldRootSignatures) {
    weldRootSignatures.map((s) => {
      allWelderBadges.push(s.signature.badge);
    });
  }

  //Filter out WELD INT or FINAL signatures
  const weldIntOrFinalSignatures = allCPJSignatures.filter(
    (s) => (s.signature.signType === 'P' || s.signature.signType === 'S') && s.signature.kicked !== 'K' && s.signature.routingType === P1_WELDINT_OR_FINAL
  );

  //Build the list of all welder signature badges
  if (weldIntOrFinalSignatures) {
    weldIntOrFinalSignatures.map((s) => {
      allWelderBadges.push(s.signature.badge);
    });
  }

  //Only return the distinct list of welder badges
  return [...new Set(allWelderBadges)];
};

export default class FinalERSPackage {
  isJointButtWeld: boolean;
  signOrPartial: string;
  allCPJSignatures: SignatureWithOQESAndFiller[];
  distinctWelderBadges: string[];
  constructor(allCPJSignatures: SignatureWithOQESAndFiller[], isJointButtWeld: boolean, signOrPartial: string) {
    this.allCPJSignatures = allCPJSignatures;
    this.isJointButtWeld = isJointButtWeld;
    this.distinctWelderBadges = getAllWeldIntOrFinalSigns(allCPJSignatures);
    this.signOrPartial = signOrPartial;
  }

  getAllSignatures() {
    console.log('**** All CPJ Signatures **************');
    console.log(this.allCPJSignatures);
    console.log('********************************');
  }

  //For P2 this is defined as the signer of the POST TACK INSP Routing
  //Fitter Badge – find the last Post Tack get the last signer badge.
  getFitterBadge() {
    const signature = this.allCPJSignatures.filter((s) => (s.signature.signType === 'P' || s.signature.signType === 'S') && s.signature.kicked !== 'K' && s.signature.routingType === P1_POSTTACK);

    console.log(signature[0] ? 'Fitter Badge: ' + signature[0].signature.badge : '');

    return signature[0] ? signature[0].signature.badge : '';
  }

  // Compl Loc – (C or K or S or H or R or N), - fyi we currently have FIT routing 2 OQEs ship or shop (ship joint or shop joint), location (Groton, Q.P., NNS, or Other).
  //  If shop and Q.P. then value should be K.  If Ship and Q.P. then value should be C (cylinder).  If Groton then S for shop and H for ship.
  //  If NNS, if ship then value should be R and shop the value should be N.  Remove Other from selection for P2 scenarios.
  // GT 6 – if the distinct welders is more than 6, then the value must be Y otherwise N.
  getCompletionLocation() {
    let locationCode = '';

    const signature = this.allCPJSignatures.filter((s) => (s.signature.signType === 'P' || s.signature.signType === 'S') && s.signature.kicked !== 'K' && s.signature.routingType === P1_FIT);

    const shipOrShop = signature[0] ? signature[0].oqesCollection.find((oqe) => oqe.name.trim() === FIT_SHIP_SHOP) : undefined;
    const location = signature[0] ? signature[0].oqesCollection.find((oqe) => oqe.name.trim() === 'LOCATION') : undefined;

    if (shipOrShop?.value === FIT_SHIP_WELD_OQE) {
      if (location?.value === 'GROTON') {
        locationCode = 'H';
      } else if (location?.value === 'QP') {
        locationCode = 'C';
      } else if (location?.value === 'NNS') {
        locationCode = 'R';
      }
    } else if (shipOrShop?.value === FIT_SHOP_WELD_OQE) {
      if (location?.value === 'GROTON') {
        locationCode = 'S';
      } else if (location?.value === 'QP') {
        locationCode = 'K';
      } else if (location?.value === 'NNS') {
        locationCode = 'N';
      }
    }

    console.log('SHIP or SHOP: ' + shipOrShop?.value);
    console.log('Location: ' + location?.value);
    console.log('Location Code: ' + locationCode);

    return locationCode;
  }

  getWelderBadge1() {
    return this.distinctWelderBadges[0] ? this.distinctWelderBadges[0] : '';
  }

  getWelderBadge2() {
    return this.distinctWelderBadges[1] ? this.distinctWelderBadges[1] : '';
  }

  getWelderBadge3() {
    return this.distinctWelderBadges[2] ? this.distinctWelderBadges[2] : '';
  }

  getWelderBadge4() {
    return this.distinctWelderBadges[3] ? this.distinctWelderBadges[3] : '';
  }

  getWelderBadge5() {
    return this.distinctWelderBadges[4] ? this.distinctWelderBadges[4] : '';
  }

  getWelderBadge6() {
    return this.distinctWelderBadges[5] ? this.distinctWelderBadges[5] : '';
  }

  getGreaterThanSixWelders() {
    let greaterThanSix = '';
    greaterThanSix = this.distinctWelderBadges.length > 6 ? 'Y' : 'N';

    if (this.signOrPartial === 'Partial' && this.distinctWelderBadges.length <= 6) {
      greaterThanSix = '';
    }

    return greaterThanSix;
  }
}
