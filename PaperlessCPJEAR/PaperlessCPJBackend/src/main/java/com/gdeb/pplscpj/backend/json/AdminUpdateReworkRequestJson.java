package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class AdminUpdateReworkRequestJson {
	
	private List<SignWithOqesRequestJson> signaturesWithOqesAndFillers;
	private String comment;
	private String processCode;
	private String processDescription;
	private String deficiencyCode;
	private String deficiencyDescription;
	private String userDept;
	private String userId;
	private String userBadge;
	private String previousSeq;
	private String processType;
	private String openRecordForPrevs;
	private String lastModified;
	private String lastPrev;
	
	public AdminUpdateReworkRequestJson(List<SignWithOqesRequestJson> signaturesWithOqesAndFillers, String comment, String processCode, String processDescription, String deficiencyCode, String deficiencyDescription, String userDept, String userId, String userBadge, String previousSeq, String processType, String openRecordForPrevs, String lastModified, String lastPrev) {
		this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
		this.comment = comment;
		this.processCode = processCode;
		this.processDescription = processDescription;
		this.deficiencyCode = deficiencyCode;
		this.deficiencyDescription = deficiencyDescription;
		this.userDept = userDept;
		this.userId = userId;
		this.userBadge = userBadge;
		this.previousSeq = previousSeq;
		this.processType = processType;
		this.openRecordForPrevs = openRecordForPrevs;
		this.lastModified = lastModified;
		this.lastPrev = lastPrev;
	}

	public List<SignWithOqesRequestJson> getSignaturesWithOqesAndFillers() {
		return signaturesWithOqesAndFillers;
	}

	public void setSignaturesWithOqesAndFillers(List<SignWithOqesRequestJson> signaturesWithOqesAndFillers) {
		this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
	}

	public String getComment() {
		return comment;
	}

	public void setComment(String comment) {
		this.comment = comment;
	}

	public String getUserDept() {
		return userDept;
	}

	public void setUserDept(String userDept) {
		this.userDept = userDept;
	}

	public String getUserId() {
		return userId;
	}

	public void setUserId(String userId) {
		this.userId = userId;
	}

	public String getUserBadge() {
		return userBadge;
	}

	public void setUserBadge(String userBadge) {
		this.userBadge = userBadge;
	}

	public String getPreviousSeq() {
		return previousSeq;
	}

	public void setPreviousSeq(String previousSeq) {
		this.previousSeq = previousSeq;
	}

	public String getProcessCode() {
		return processCode;
	}

	public void setProcessCode(String processCode) {
		this.processCode = processCode;
	}

	public String getProcessDescription() {
		return processDescription;
	}

	public void setProcessDescription(String processDescription) {
		this.processDescription = processDescription;
	}

	public String getDeficiencyCode() {
		return deficiencyCode;
	}

	public void setDeficiencyCode(String deficiencyCode) {
		this.deficiencyCode = deficiencyCode;
	}

	public String getDeficiencyDescription() {
		return deficiencyDescription;
	}

	public void setDeficiencyDescription(String deficiencyDescription) {
		this.deficiencyDescription = deficiencyDescription;
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getOpenRecordForPrevs() {
		return openRecordForPrevs;
	}

	public void setOpenRecordForPrevs(String openRecordForPrevs) {
		this.openRecordForPrevs = openRecordForPrevs;
	}

	public String getLastModified() {
		return lastModified;
	}

	public void setLastModified(String lastModified) {
		this.lastModified = lastModified;
	}

	public String getLastPrev() {
		return lastPrev;
	}

	public void setLastPrev(String lastPrev) {
		this.lastPrev = lastPrev;
	}
}
