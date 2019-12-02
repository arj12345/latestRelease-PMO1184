package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.MmapJointHull;
import com.gdeb.pplscpj.db.model.MmapJointHullPK;

public class MmapJointHullJson {

	private String hullNum;
	private String hullCode;
	private String csa;
	private String shipyard;

	public MmapJointHullJson(MmapJointHull jpa) {
		MmapJointHullPK pk = jpa.getId();
		this.hullNum = pk.getHullNum();
		this.hullCode = pk.getHullCode();
		this.csa = jpa.getCsa();
		this.shipyard = jpa.getShipyard();
	}

	public String getHullNum() {
		return hullNum;
	}

	public void setHullNum(String hullNum) {
		this.hullNum = hullNum;
	}

	public String getHullCode() {
		return hullCode;
	}

	public void setHullCode(String hullCode) {
		this.hullCode = hullCode;
	}

	public String getCsa() {
		return csa;
	}

	public void setCsa(String csa) {
		this.csa = csa;
	}

	public String getShipyard() {
		return shipyard;
	}

	public void setShipyard(String shipyard) {
		this.shipyard = shipyard;
	}

}
