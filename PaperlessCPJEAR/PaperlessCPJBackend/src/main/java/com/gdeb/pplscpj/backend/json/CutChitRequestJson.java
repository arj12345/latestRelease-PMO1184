package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class CutChitRequestJson {

    @Override
    public String toString() {
        return "CutChitRequestJson [signaturesWithOqesAndFillers=" + signaturesWithOqesAndFillers + ", xrefSeq="
                + xrefSeq + ", xrefId=" + xrefId + ", cutChitRouting=" + cutChitRouting + ", comment=" + comment
                + ", processCode=" + processCode + ", processDescription=" + processDescription + ", deficiencyCode="
                + deficiencyCode + ", deficiencyDescription=" + deficiencyDescription + ", userDept=" + userDept
                + ", userId=" + userId + ", userBadge=" + userBadge + ", processType=" + processType + ", lastModified="
                + lastModified + "]";
    }

    private List<SignWithOqesRequestJson> signaturesWithOqesAndFillers;
    private String xrefSeq;
    private String xrefId;
    private String cutChitRouting; // This will be the routing that the new sequence will start with.
    private String comment;
    private String processCode;
    private String processDescription;
    private String deficiencyCode;
    private String deficiencyDescription;
    private String ccNumber;
    private String ccReason;
    private String ccDate;
    private String ccRemarks;
    private String userDept;
    private String userId;
    private String userBadge;
    private String processType;
    private String lastModified;
    private String lastPrev;
    private String rtType;
    private String info;

    public CutChitRequestJson(String xrefId, String xrefSeq, String cutChitRouting,
                              List<SignWithOqesRequestJson> signaturesWithOqesAndFillers, String comment, String processCode,
                              String processDescription, String deficiencyCode, String deficiencyDescription, String ccNumber, String ccReason,
                              String ccDate, String ccRemarks, String userDept, String userId, String userBadge, String processType,
                              String lastModified, String lastPrev, String rtType, String info) {
        this.xrefId = xrefId;
        this.xrefSeq = xrefSeq;
        this.cutChitRouting = cutChitRouting;
        this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
        this.processCode = processCode;
        this.processDescription = processDescription;
        this.deficiencyCode = deficiencyCode;
        this.ccNumber = ccNumber;
        this.ccReason = ccReason;
        this.ccDate = ccDate;
        this.ccRemarks = ccRemarks;
        this.userDept = userDept;
        this.userId = userId;
        this.userBadge = userBadge;
        this.processType = processType;
        this.lastModified = lastModified;
        this.lastPrev = lastPrev;
        this.rtType = rtType;
        this.info = info;
    }

    /**
     * @return the rtType
     */
    public String getRtType() {
        return rtType;
    }

    /**
     * @return the info
     */
    public String getInfo() {
        return info;
    }

    public List<SignWithOqesRequestJson> getSignaturesWithOqesAndFillers() {
        return signaturesWithOqesAndFillers;
    }

    public void setSignaturesWithOqesAndFillers(List<SignWithOqesRequestJson> signaturesWithOqesAndFillers) {
        this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
    }

    /**
     * @return the xrefSeq
     */
    public String getXrefSeq() {
        return xrefSeq;
    }

    /**
     * @param xrefSeq the xrefSeq to set
     */
    public void setXrefSeq(String xrefSeq) {
        this.xrefSeq = xrefSeq;
    }

    /**
     * @return the xrefId
     */
    public String getXrefId() {
        return xrefId;
    }

    /**
     * @param xrefId the xrefId to set
     */
    public void setXrefId(String xrefId) {
        this.xrefId = xrefId;
    }

    /**
     * @return the cutChitRouting
     */
    public String getCutChitRouting() {
        return cutChitRouting;
    }

    /**
     * @param cutChitRouting the cutChitRouting to set
     */
    public void setCutChitRouting(String cutChitRouting) {
        this.cutChitRouting = cutChitRouting;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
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

    public String getProcessType() {
        return processType;
    }

    public void setProcessType(String processType) {
        this.processType = processType;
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

    public String getCcNumber() {
        return ccNumber;
    }

    public void setCcNumber(String ccNumber) {
        this.ccNumber = ccNumber;
    }

    public String getCcReason() {
        return ccReason;
    }

    public void setCcReason(String ccReason) {
        this.ccReason = ccReason;
    }

    public String getCcDate() {
        return ccDate;
    }

    public void setCcDate(String ccDate) {
        this.ccDate = ccDate;
    }

    public String getCcRemarks() {
        return ccRemarks;
    }

    public void setCcRemarks(String ccRemarks) {
        this.ccRemarks = ccRemarks;
    }

}
