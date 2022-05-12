package com.gdeb.pplscpj.backend.json;

import java.math.BigDecimal;
import java.util.List;

public class SignatureWithOqesFillersAndProcessTypeJson {

	private RoutingSignatureJson signature;
	private List<SignatureOqeJson> oqes;
	private String processType;
	private BigDecimal routingNumber;
	private BigDecimal secondaryRoutingNumber;
	
	public SignatureWithOqesFillersAndProcessTypeJson(RoutingSignatureJson signature, List<SignatureOqeJson> oqes, String processType, BigDecimal routingNumber, BigDecimal secondaryRoutingNumber) {

		this.setSignature(signature);
		this.setOqes(oqes);
		this.setProcessType(processType);
		this.setRoutingNumber(routingNumber);
		this.setSecondaryRoutingNumber(secondaryRoutingNumber);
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

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public BigDecimal getRoutingNumber() {
		return routingNumber;
	}

	public void setRoutingNumber(BigDecimal routingNumber) {
		this.routingNumber = routingNumber;
	}

	public BigDecimal getSecondaryRoutingNumber() {
		return secondaryRoutingNumber;
	}

	public void setSecondaryRoutingNumber(BigDecimal secondaryRoutingNumber) {
		this.secondaryRoutingNumber = secondaryRoutingNumber;
	}


	
}
