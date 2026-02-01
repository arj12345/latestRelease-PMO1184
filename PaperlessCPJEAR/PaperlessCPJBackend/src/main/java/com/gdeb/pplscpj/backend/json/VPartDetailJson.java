package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.VPartDetail;

public class VPartDetailJson {
    private long objId;
    private String catalogNumber;
    private String smc;

    public VPartDetailJson(VPartDetail jpa) {
        this.objId = jpa.getObjId();
        this.catalogNumber = jpa.getCatalogNumber();
        this.smc = jpa.getSmc();
    }

    public long getObjId() {
        return objId;
    }

    public void setObjId(long objId) {
        this.objId = objId;
    }

    public String getCatalogNumber() {
        return catalogNumber;
    }

    public void setCatalogNumber(String catalogNumber) {
        this.catalogNumber = catalogNumber;
    }

    public String getSmc() {
        return smc;
    }

    public void setSmc(String smc) {
        this.smc = smc;
    }
}
