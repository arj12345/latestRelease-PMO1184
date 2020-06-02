package com.gdeb.pplscpj.backend.json;

import java.math.BigDecimal;

import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.gdeb.pplscpj.db.model.SignatureOqePK;

public class SignatureOqeJson {

	private String name;
	private long signatureId;
	
	private BigDecimal sequence;
	private String value;
	
	public SignatureOqeJson(SignatureOqe jpa) {
		SignatureOqePK pk = jpa.getId();
		this.name = pk.getName();
		this.signatureId = pk.getSignatureId();

		this.sequence = jpa.getSequence();
		this.value = jpa.getValue();
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public long getSignatureId() {
		return signatureId;
	}

	public void setSignatureId(long signatureId) {
		this.signatureId = signatureId;
	}

	public BigDecimal getSequence() {
		return sequence;
	}

	public void setSequence(BigDecimal sequence) {
		this.sequence = sequence;
	}

	public String getValue() {
		return value;
	}

	public void setValue(String value) {
		this.value = value;
	}
	
}
