package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.math.BigDecimal;


/**
 * The persistent class for the SIGNATURE_OQE database table.
 * 
 */
@Entity
@Table(name="SIGNATURE_OQE")
@NamedQuery(name="SignatureOqe.findAll", query="SELECT s FROM SignatureOqe s")
public class SignatureOqe implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private SignatureOqePK id;

	@Column(name="\"SEQUENCE\"")
	private BigDecimal sequence;

	@Column(name="\"VALUE\"")
	private String value;

	public SignatureOqe() {
	}

	public SignatureOqePK getId() {
		return this.id;
	}

	public void setId(SignatureOqePK id) {
		this.id = id;
	}

	public BigDecimal getSequence() {
		return this.sequence;
	}

	public void setSequence(BigDecimal sequence) {
		this.sequence = sequence;
	}

	public String getValue() {
		return this.value;
	}

	public void setValue(String value) {
		this.value = value;
	}

}