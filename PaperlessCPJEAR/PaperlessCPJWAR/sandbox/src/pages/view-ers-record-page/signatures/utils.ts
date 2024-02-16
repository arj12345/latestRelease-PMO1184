import { RoutingTypeOqe } from '../../../model';
import { OqeField, OqeFieldList } from '../../../model/ers/ErsSignoff';

//Checks if there previous oqes that aren't filled yet, if so it will return true to disable current one before previous one gets filled out
export function isOqeDisabledBasedOnOtherOqes(objOqes: RoutingTypeOqe[], oqe: string) {
  if (oqe.endsWith('1') || !/\d$/.test(oqe)) return false;

  const oqeValues = new Map();

  for (const obj of objOqes) {
    oqeValues.set(obj.oqe, obj.value);
  }

  const currentIndex = objOqes.findIndex((obj) => obj.oqe === oqe);

  if (currentIndex === -1) return false;

  for (let i = currentIndex - 1; i >= 0; i--) {
    const obj = objOqes[i];

    if (!oqe.startsWith(obj.oqe.substring(0, obj.oqe.length - 1))) {
      break;
    }

    if (oqeValues.get(obj.oqe) === null || oqeValues.get(obj.oqe) === '' || oqeValues.get(obj.oqe) === undefined) {
      return true;
    }

    if (!(obj.oqeRequired === 'Y')) break;
  }

  return false;
}


export function isStructuralOqeDisabledBasedOnOtherOqes(objOqes: OqeField[], oqe: string) {
  if (oqe.endsWith('1') || !/\d$/.test(oqe)) return false;

  const oqeValues = new Map();

  for (const obj of objOqes) {
    oqeValues.set(obj.legacyName, obj.value);
  }

  const currentIndex = objOqes.findIndex((obj) => obj.legacyName === oqe);

  if (currentIndex === -1) return false;

  for (let i = currentIndex - 1; i >= 0; i--) {
    const obj = objOqes[i];

    if (!oqe.startsWith(obj.legacyName.substring(0, obj.legacyName.length - 1))) {
      break;
    }

    if (oqeValues.get(obj.legacyName) === null || oqeValues.get(obj.legacyName) === '' || oqeValues.get(obj.legacyName) === undefined) {
      return true;
    }

    if (!(obj.required === 'T')) break;
  }

  return false;
}

export function isOqeRequired(oqe: RoutingTypeOqe) {
  return oqe.oqeRequired?.toUpperCase() === 'Y';
}

export function generateCollectionLabel(oqeName: string) {
  if (!oqeName.endsWith('_COLLECTION')) return 'Collection Title';

  let label = oqeName.slice(0, -11);

  let words = label.split('_');

  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
  }

  label = words.join(' ');
  return label;
}
