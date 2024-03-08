package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class SignatureWithOqesAndFillersJson {

	private RoutingSignatureJson signature;
	private List<SignatureOQESJson> oqesCollection;

	
	public SignatureWithOqesAndFillersJson(RoutingSignatureJson signature,  List<SignatureOQESJson> oqesCollection) {

		this.setSignature(signature);
		this.setOqesCollection(oqesCollection);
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
	 * @return the oqesCollection
	 */
	public List<SignatureOQESJson> getOqesCollection() {
		return oqesCollection;
	}

	/**
	 * @param oqesCollection the oqesCollection to set
	 */
	public void setOqesCollection(List<SignatureOQESJson> oqesCollection) {
		this.oqesCollection = oqesCollection;
	}

}
