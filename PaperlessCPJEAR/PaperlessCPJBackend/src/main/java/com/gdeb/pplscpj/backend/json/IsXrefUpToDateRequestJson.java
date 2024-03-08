package com.gdeb.pplscpj.backend.json;

public class IsXrefUpToDateRequestJson {

	String xref;
	String lastModified;
	
	public IsXrefUpToDateRequestJson(String xref, String lastModified) {
		this.xref = xref;
		this.lastModified = lastModified;
	}

	public String getXref() {
		return xref;
	}

	public void setXref(String xref) {
		this.xref = xref;
	}

	public String getLastModified() {
		return lastModified;
	}

	public void setLastModified(String lastModified) {
		this.lastModified = lastModified;
	}
}
