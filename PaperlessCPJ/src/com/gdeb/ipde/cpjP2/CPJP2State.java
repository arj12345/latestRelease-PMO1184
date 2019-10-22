package com.gdeb.ipde.cpjP2;

import java.util.HashMap;

public abstract class CPJP2State {
	CpjP2Manager theManager = null;
	void sign(String arg) {};
	void unsign(){};
	boolean prev() {return false;}
	CPJCard cpjCard;
	
	private HashMap<String, String> readStateFields() {
		return null;
		
	}
	
	private HashMap<String, String> readCPJCard() {
		return null;
		
	}

}
