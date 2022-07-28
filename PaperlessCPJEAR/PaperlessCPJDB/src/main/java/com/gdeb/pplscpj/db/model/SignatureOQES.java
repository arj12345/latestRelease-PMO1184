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
	
	@Column(name="ATTACHMENT_ID")
	private long attachmentId;
	
	@Column(name="OQE_TYPE")
	private String oqeType;

	/**
	 * @return the attachmentId
	 */
	public long getAttachmentId() {
		return attachmentId;
	}

	/**
	 * @param attachmentId the attachmentId to set
	 */
	public void setAttachmentId(long attachmentId) {
		this.attachmentId = attachmentId;
	}

	/**
	 * @return the oqeType
	 */
	public String getOqeType() {
		return oqeType;
	}

	/**
	 * @param oqeType the oqeType to set
	 */
	public void setOqeType(String oqeType) {
		this.oqeType = oqeType;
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