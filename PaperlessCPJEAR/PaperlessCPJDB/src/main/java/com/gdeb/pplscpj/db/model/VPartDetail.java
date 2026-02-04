package com.gdeb.pplscpj.db.model;

import javax.persistence.*;
import java.io.Serializable;

/**
 * The persistent class for the V_PART_DETAIL database view.
 */
@Entity
@Table(name = "V_PART_DETAIL", schema = "PPLSCPJ")
@NamedQuery(name = "VPartDetail.findAll", query = "SELECT v FROM VPartDetail v")
public class VPartDetail implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @Column(name = "OBJ_ID")
    private long objId;

    @Column(name = "CATALOG_NUMBER")
    private String catalogNumber;

    @Column(name = "SMC")
    private String smc;

    public VPartDetail() {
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
