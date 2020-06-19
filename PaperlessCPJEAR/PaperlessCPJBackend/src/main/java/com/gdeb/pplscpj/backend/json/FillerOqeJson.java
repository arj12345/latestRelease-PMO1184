package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.FillerOqe;
import com.gdeb.pplscpj.db.model.FillerOqePK;

public class FillerOqeJson {

	private FillerOqePK id;
	private String fillerMatSize;
	private String fillerMatType;
	private String fillerMic;
	
	public FillerOqeJson(FillerOqe jpa) {
		this.id = jpa.getId();
		this.fillerMatSize = jpa.getFillerMatSize();
		this.fillerMatType = jpa.getFillerMatType();
		this.fillerMic = jpa.getFillerMic();
	}

	public FillerOqePK getId() {
		return id;
	}

	public void setId(FillerOqePK id) {
		this.id = id;
	}

	public String getFillerMatSize() {
		return fillerMatSize;
	}

	public void setFillerMatSize(String fillerMatSize) {
		this.fillerMatSize = fillerMatSize;
	}

	public String getFillerMatType() {
		return fillerMatType;
	}

	public void setFillerMatType(String fillerMatType) {
		this.fillerMatType = fillerMatType;
	}

	public String getFillerMic() {
		return fillerMic;
	}

	public void setFillerMic(String fillerMic) {
		this.fillerMic = fillerMic;
	}
	
}
