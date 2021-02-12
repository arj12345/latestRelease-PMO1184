package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;


/**
 * The persistent class for the KAFKA_CODES database table.
 * 
 */
@Entity
@Table(name="KAFKA_CODES", schema="PPLSCPJ")
@NamedQuery(name="KafkaCode.findAll", query="SELECT k FROM KafkaCode k")
public class KafkaCode implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private KafkaCodePK id;

	@Column(name="EVENT_CODE")
	private String eventCode;

	@Column(name="EVENT_DETAILS")
	private String eventDetails;

	private String url;

	public KafkaCode() {
	}

	public KafkaCodePK getId() {
		return this.id;
	}

	public void setId(KafkaCodePK id) {
		this.id = id;
	}

	public String getEventCode() {
		return this.eventCode;
	}

	public void setEventCode(String eventCode) {
		this.eventCode = eventCode;
	}

	public String getEventDetails() {
		return this.eventDetails;
	}

	public void setEventDetails(String eventDetails) {
		this.eventDetails = eventDetails;
	}

	public String getUrl() {
		return this.url;
	}

	public void setUrl(String url) {
		this.url = url;
	}

}