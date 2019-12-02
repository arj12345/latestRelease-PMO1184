package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;


/**
 * The persistent class for the MMAP_JOINT_HULLS database table.
 * 
 */
@Entity
@Table(name="MMAP_JOINT_HULLS", schema="MMP")
@NamedQuery(name="MmapJointHull.findAll", query="SELECT m FROM MmapJointHull m")
public class MmapJointHull implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private MmapJointHullPK id;

	private String csa;

	private String shipyard;

	public MmapJointHull() {
	}

	public MmapJointHullPK getId() {
		return this.id;
	}

	public void setId(MmapJointHullPK id) {
		this.id = id;
	}

	public String getCsa() {
		return this.csa;
	}

	public void setCsa(String csa) {
		this.csa = csa;
	}

	public String getShipyard() {
		return this.shipyard;
	}

	public void setShipyard(String shipyard) {
		this.shipyard = shipyard;
	}

}