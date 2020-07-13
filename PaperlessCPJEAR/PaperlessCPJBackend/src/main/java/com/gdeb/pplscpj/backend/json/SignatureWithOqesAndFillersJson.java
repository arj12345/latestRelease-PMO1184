package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class SignatureWithOqesAndFillersJson {

	private RoutingSignatureJson signature;
	private List<SignatureOqeJson> oqes;
	private List<FillerOqeJson> fillers;
	
	public SignatureWithOqesAndFillersJson(RoutingSignatureJson signature, List<SignatureOqeJson> oqes, List<FillerOqeJson> fillers) {

		this.setSignature(signature);
		this.setOqes(oqes);
		this.setFillers(fillers);
	}

	/**
	 * @return the signature
	 */
	public RoutingSignatureJson getSignature() {
		return signature;
	}

	/**
	 * @param signature the signature to set
	 */
	public void setSignature(RoutingSignatureJson signature) {
		this.signature = signature;
	}

	/**
	 * @return the oqes
	 */
	public List<SignatureOqeJson> getOqes() {
		return oqes;
	}

	/**
	 * @param oqes the oqes to set
	 */
	public void setOqes(List<SignatureOqeJson> oqes) {
		this.oqes = oqes;
	}

	/**
	 * @return the fillers
	 */
	public List<FillerOqeJson> getFillers() {
		return fillers;
	}

	/**
	 * @param fillers the fillers to set
	 */
	public void setFillers(List<FillerOqeJson> fillers) {
		this.fillers = fillers;
	}


	
}
