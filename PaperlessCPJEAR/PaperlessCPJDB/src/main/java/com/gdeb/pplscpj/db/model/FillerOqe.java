package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;


/**
 * The persistent class for the FILLER_OQE database table.
 * 
 */
@Entity
@Table(name="FILLER_OQE", schema="PPLSCPJ")
@NamedQuery(name="FillerOqe.findAll", query="SELECT f FROM FillerOqe f")
public class FillerOqe implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private FillerOqePK id;

	@Column(name="FILLER_MAT_SIZE")
	private String fillerMatSize;

	@Column(name="FILLER_MAT_TYPE")
	private String fillerMatType;

	@Column(name="FILLER_MIC")
	private String fillerMic;

	public FillerOqe() {
	}

	public FillerOqePK getId() {
		return this.id;
	}

	public void setId(FillerOqePK id) {
		this.id = id;
	}

	public String getFillerMatSize() {
		return this.fillerMatSize;
	}

	public void setFillerMatSize(String fillerMatSize) {
		this.fillerMatSize = fillerMatSize;
	}

	public String getFillerMatType() {
		return this.fillerMatType;
	}

	public void setFillerMatType(String fillerMatType) {
		this.fillerMatType = fillerMatType;
	}

	public String getFillerMic() {
		return this.fillerMic;
	}

	public void setFillerMic(String fillerMic) {
		this.fillerMic = fillerMic;
	}

	@Override
	public String toString() {
		return "FillerOqe [id=" + id.toString() + ", fillerMatSize=" + fillerMatSize + ", fillerMatType=" + fillerMatType
				+ ", fillerMic=" + fillerMic + "]";
	}

}