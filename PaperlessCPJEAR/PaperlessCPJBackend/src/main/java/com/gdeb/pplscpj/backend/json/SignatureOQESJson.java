package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.gdeb.pplscpj.db.model.SignatureOQESPK;

public class SignatureOQESJson {

	private SignatureOQESPK id;
	private String collectionName;
	private String displayName;
	private String name;
	private String value;
	private String oqeType;
	private long attachmentId;
	
	
	public SignatureOQESJson(SignatureOQES jpa) {
		this.id = jpa.getId();

		this.collectionName = jpa.getCollectionName();
		this.displayName = jpa.getDisplayName();
		this.name = jpa.getName();
		this.value = jpa.getValue();
		this.oqeType = jpa.getOqeType();
		this.attachmentId = jpa.getId().getAttachmentId();
		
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


	@Override
	public String toString() {
		return "SignatureOQESJson [id=" + id + ", collectionName=" + collectionName + ", displayName=" + displayName
				+ ", name=" + name + ", value=" + value + "]";
	}


	/**
	 * @return the id
	 */
	public SignatureOQESPK getId() {
		return id;
	}


	/**
	 * @param id the id to set
	 */
	public void setId(SignatureOQESPK id) {
		this.id = id;
	}


	/**
	 * @return the collectionName
	 */
	public String getCollectionName() {
		return collectionName;
	}


	/**
	 * @param collectionName the collectionName to set
	 */
	public void setCollectionName(String collectionName) {
		this.collectionName = collectionName;
	}


	/**
	 * @return the displayName
	 */
	public String getDisplayName() {
		return displayName;
	}


	/**
	 * @param displayName the displayName to set
	 */
	public void setDisplayName(String displayName) {
		this.displayName = displayName;
	}


	/**
	 * @return the name
	 */
	public String getName() {
		return name;
	}


	/**
	 * @param name the name to set
	 */
	public void setName(String name) {
		this.name = name;
	}


	/**
	 * @return the value
	 */
	public String getValue() {
		return value;
	}


	/**
	 * @param value the value to set
	 */
	public void setValue(String value) {
		this.value = value;
	}


	
}
