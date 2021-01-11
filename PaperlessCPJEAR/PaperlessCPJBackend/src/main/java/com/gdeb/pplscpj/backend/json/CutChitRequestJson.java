package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class CutChitRequestJson {

	
	private List<SignWithOqesRequestJson> signaturesWithOqesAndFillers;
	private String xrefSeq;
	private String xrefId;
	private String cutChitRouting; //This will be the routing that the new sequence will start with.
	
	public CutChitRequestJson(String xrefId, String xrefSeq, String cutChitRouting, List<SignWithOqesRequestJson> signaturesWithOqesAndFillers) {
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.cutChitRouting = cutChitRouting;
		this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
	}

	public List<SignWithOqesRequestJson> getSignaturesWithOqesAndFillers() {
		return signaturesWithOqesAndFillers;
	}

	public void setSignaturesWithOqesAndFillers(List<SignWithOqesRequestJson> signaturesWithOqesAndFillers) {
		this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
	}

	/**
	 * @return the xrefSeq
	 */
	public String getXrefSeq() {
		return xrefSeq;
	}

	/**
	 * @param xrefSeq the xrefSeq to set
	 */
	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}

	/**
	 * @return the xrefId
	 */
	public String getXrefId() {
		return xrefId;
	}

	/**
	 * @param xrefId the xrefId to set
	 */
	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}

	/**
	 * @return the cutChitRouting
	 */
	public String getCutChitRouting() {
		return cutChitRouting;
	}

	/**
	 * @param cutChitRouting the cutChitRouting to set
	 */
	public void setCutChitRouting(String cutChitRouting) {
		this.cutChitRouting = cutChitRouting;
	}


}
