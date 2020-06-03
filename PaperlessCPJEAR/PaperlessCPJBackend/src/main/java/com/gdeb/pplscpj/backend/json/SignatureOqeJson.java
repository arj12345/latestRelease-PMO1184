package com.gdeb.pplscpj.backend.json;

import java.math.BigDecimal;

import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.gdeb.pplscpj.db.model.SignatureOqePK;

public class SignatureOqeJson {

	private SignatureOqePK id;
	private BigDecimal sequence;
	private String value;
	
	public SignatureOqeJson(SignatureOqe jpa) {
		this.id = jpa.getId();

		this.sequence = jpa.getSequence();
		this.value = jpa.getValue();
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

	public SignatureOqePK getId() {
		return id;
	}

	public void setId(SignatureOqePK id) {
		this.id = id;
	}
	
}
