import notify, { ERROR } from "../../../alerts/notifier";

const getCurrentXREFLevel = (info) => {
  return info ? info.secondaryId.substring(19, 20).trim() : "";
}


export default class RelatedXREFs {
  constructor(
    data
  ) {
    this.data = data
    this.currentXREFLevel = getCurrentXREFLevel(data.Info)
    this.relatedXREFS = data.relatedXREFS;
  }


  getRelatedXREFsUNSAT() {

    const unsatXREFs = []

    console.log("Current XREF POLY Bay Level: " + this.currentXREFLevel)

    console.log("***** LIST of RELATED POLY BAY XREFS ********")

    if (Array.isArray(this.relatedXREFS)) {
      this.relatedXREFS.map(xref => {

        console.log(JSON.stringify(xref))

        if (xref.level < this.currentXREFLevel && xref.status === "Should be U, but pass for now") {
          unsatXREFs.push(xref.xref)
        }
      })
    } else {
      notify(this.relatedXREFS, ERROR)
      // unsatXREFs.push(this.relatedXREFS)
    }

    return unsatXREFs;
  }


}
