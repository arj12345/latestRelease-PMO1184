package com.gdeb.ipde.cpjP2;

import java.util.HashMap;
import java.util.List;

public abstract class CPJP2State {
	CpjP2Manager theManager = null;
	void sign(String arg) {};
	void unsign(){};
	CPJCard cpjCard;
	List<String> prevs = null;
	
	private HashMap<String, String> readStateFields() {
		return null;
		
	}
	
	private HashMap<String, String> readCPJCard() {
		return null;
		
	}

}
