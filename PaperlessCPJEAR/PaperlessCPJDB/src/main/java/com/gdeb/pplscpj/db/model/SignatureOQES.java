package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;


/**
 * The persistent class for the SIGNATURE_OQES database table.
 * 
 */
@Entity
@Table(name="SIGNATURE_OQES", schema="PPLSCPJ")
@NamedQuery(name="SignatureOQES.findAll", query="SELECT s FROM SignatureOQES s")
public class SignatureOQES implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private SignatureOQESPK id;

	@Column(name="COLLECTION_NAME")
	private String collectionName;

	@Column(name="DISPLAY_NAME")
	private String displayName;

	private String name;

	@Column(name="\"VALUE\"")
	private String value;
	
	private long Attachment_Id;
	
	@Column(name="OQE_TYPE")
	private String Oqe_Type;

	/**
	 * @return the attachment_Id
	 */
	public long getAttachment_Id() {
		return Attachment_Id;
	}

	/**
	 * @param attachment_Id the attachment_Id to set
	 */
	public void setAttachment_Id(long attachment_Id) {
		Attachment_Id = attachment_Id;
	}

	/**
	 * @return the oqe_Type
	 */
	public String getOqe_Type() {
		return Oqe_Type;
	}

	/**
	 * @param oqe_Type the oqe_Type to set
	 */
	public void setOqe_Type(String oqe_Type) {
		Oqe_Type = oqe_Type;
	}

	public SignatureOQES() {
	}

	public SignatureOQESPK getId() {
		return this.id;
	}

	public void setId(SignatureOQESPK id) {
		this.id = id;
	}

	public String getCollectionName() {
		return this.collectionName;
	}

	public void setCollectionName(String collectionName) {
		this.collectionName = collectionName;
	}

	public String getDisplayName() {
		return this.displayName;
	}

	public void setDisplayName(String displayName) {
		this.displayName = displayName;
	}

	public String getName() {
		return this.name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getValue() {
		return this.value;
	}

	public void setValue(String value) {
		this.value = value;
	}

}