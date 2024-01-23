package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Lob;
import javax.persistence.NamedQuery;
import javax.persistence.Table;


/**
 * The persistent class for the PREFERENCES database table.
 * 
 */
@Entity
@Table(name="PREFERENCES", schema="PPLSCPJ")
@NamedQuery(name="Preference.findAll", query="SELECT p FROM Preference p")
public class Preference implements Serializable {
	private static final long serialVersionUID = 1L;

	@Id
	@GeneratedValue(strategy=GenerationType.AUTO)
	private String username;

	@Column(name="LAST_USER_INFO_ACCESS")
	private Date lastUserInfoAccessTime;
	
	@Lob
	private byte[] content;

	public Preference() {
	}

	public String getUsername() {
		return this.username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public byte[] getContent() {
		return this.content;
	}

	public void setContent(byte[] content) {
		this.content = content;
	}

	public Date getLastUserInfoAccessTime() {
		return lastUserInfoAccessTime;
	}

	public void setLastUserInfoAccessTime(Date lastUserInfoAccessTime) {
		this.lastUserInfoAccessTime = lastUserInfoAccessTime;
	}


}
