package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.math.BigDecimal;


/**
 * The persistent class for the SIGNATURE_OQE database table.
 * 
 */
@Entity
@Table(name="SIGNATURE_OQE", schema="PPLSCPJ")
@NamedQuery(name="SignatureOqe.findAll", query="SELECT s FROM SignatureOqe s")
public class SignatureOqe implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private SignatureOqePK id;

	private BigDecimal counter;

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

	public BigDecimal getCounter() {
		return this.counter;
	}

	public void setCounter(BigDecimal counter) {
		this.counter = counter;
	}

	public String getValue() {
		return this.value;
	}

	public void setValue(String value) {
		this.value = value;
	}

	@Override
	public String toString() {
		return "SignatureOqe [id=" + id.toString() + ", counter=" + counter + ", value=" + value + "]";
	}

}