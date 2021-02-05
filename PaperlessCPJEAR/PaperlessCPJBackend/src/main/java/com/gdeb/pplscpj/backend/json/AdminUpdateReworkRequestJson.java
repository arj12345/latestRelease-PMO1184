package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class AdminUpdateReworkRequestJson {
	
	private List<SignWithOqesRequestJson> signaturesWithOqesAndFillers;
	private String processDefComment;
	private String reasonForChange;
	private String userDept;
	private String previousSeq;
	
	public AdminUpdateReworkRequestJson(List<SignWithOqesRequestJson> signaturesWithOqesAndFillers, String processDefComment, String reasonForChange, String userDept, String previousSeq) {
		this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
		this.processDefComment = processDefComment;
		this.reasonForChange = reasonForChange;
		this.userDept = userDept;
		this.previousSeq = previousSeq;
	}

	public List<SignWithOqesRequestJson> getSignaturesWithOqesAndFillers() {
		return signaturesWithOqesAndFillers;
	}

	public void setSignaturesWithOqesAndFillers(List<SignWithOqesRequestJson> signaturesWithOqesAndFillers) {
		this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
	}

	public String getProcessDefComment() {
		return processDefComment;
	}

	public void setProcessDefComment(String processDefComment) {
		this.processDefComment = processDefComment;
	}

	public String getReasonForChange() {
		return reasonForChange;
	}

	public void setReasonForChange(String reasonForChange) {
		this.reasonForChange = reasonForChange;
	}

	public String getUserDept() {
		return userDept;
	}

	public void setUserDept(String userDept) {
		this.userDept = userDept;
	}

	public String getPreviousSeq() {
		return previousSeq;
	}

	public void setPreviousSeq(String previousSeq) {
		this.previousSeq = previousSeq;
	}
}
