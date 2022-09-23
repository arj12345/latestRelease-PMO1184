package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class CutChitDXCJson {

	private String xref;
	private String seq;
	private String event_code;
	private String cause_code;
	private String reason_code;
	private String reason_and_cause;
	private String change_reason;
	private List<CutChitDXCRoutingJson> routing;
	
	public CutChitDXCJson(String xref, String seq, String event_code, String cause_code, String reason_code, String reason_and_cause, String change_reason, List<CutChitDXCRoutingJson> routing) {
		this.xref = xref;
		this.seq = seq;
		this.event_code = event_code;
		this.cause_code = cause_code;
		this.reason_code = reason_code;
		this.reason_and_cause = reason_and_cause;
		this.change_reason = change_reason;
		this.routing = routing;
	}
	
	public CutChitDXCJson () {
		
	}

	public String getXref() {
		return xref;
	}

	public void setXref(String xref) {
		this.xref = xref;
	}

	public String getSeq() {
		return seq;
	}

	public void setSeq(String seq) {
		this.seq = seq;
	}

	public String getEvent_code() {
		return event_code;
	}

	public void setEvent_code(String event_code) {
		this.event_code = event_code;
	}

	public String getCause_code() {
		return cause_code;
	}

	public void setCause_code(String cause_code) {
		this.cause_code = cause_code;
	}

	public String getReason_code() {
		return reason_code;
	}

	public void setReason_code(String reason_code) {
		this.reason_code = reason_code;
	}

	public String getReason_and_cause() {
		return reason_and_cause;
	}

	public void setReason_and_cause(String reason_and_cause) {
		this.reason_and_cause = reason_and_cause;
	}

	public String getChange_reason() {
		return change_reason;
	}

	public void setChange_reason(String change_reason) {
		this.change_reason = change_reason;
	}

	public List<CutChitDXCRoutingJson> getRouting() {
		return routing;
	}

	public void setRouting(List<CutChitDXCRoutingJson> routing) {
		this.routing = routing;
	}
	
}
