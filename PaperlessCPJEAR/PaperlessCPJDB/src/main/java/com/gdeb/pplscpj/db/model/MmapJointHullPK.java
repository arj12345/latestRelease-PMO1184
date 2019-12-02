package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the MMAP_JOINT_HULLS database table.
 * 
 */
@Embeddable
public class MmapJointHullPK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="HULL_NUM")
	private String hullNum;

	@Column(name="HULL_CODE")
	private String hullCode;

	public MmapJointHullPK() {
	}
	public String getHullNum() {
		return this.hullNum;
	}
	public void setHullNum(String hullNum) {
		this.hullNum = hullNum;
	}
	public String getHullCode() {
		return this.hullCode;
	}
	public void setHullCode(String hullCode) {
		this.hullCode = hullCode;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof MmapJointHullPK)) {
			return false;
		}
		MmapJointHullPK castOther = (MmapJointHullPK)other;
		return 
			this.hullNum.equals(castOther.hullNum)
			&& this.hullCode.equals(castOther.hullCode);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.hullNum.hashCode();
		hash = hash * prime + this.hullCode.hashCode();
		
		return hash;
	}
}