package com.gdeb.ipde.cpjP2;

public class Tack extends CPJP2State {

	public Tack() {
		//Check prevs.  If this list contains Tack, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 
	}
	
	//KEITH- Do we need CPJ to take actions on the Tack check Technique Weld Sheet?  or does this happen externally in AWPPSS?
	//(if so applies to previous routing as well
	private void saveTackFillerMaterialFields(String args) {
	// TODO Auto-generated method stub
		
	}

	
	@Override
    public void sign(String arg) {
		//1. Validate FillerMaterial data
		//2. One Transaction- Update CpjP2Manager to new state and Save signature 
    }
	

    @Override
    public void unsign() {
    	// 1. One Transaction- Mark previous routing (FIT) as erroneous and Update CpjP2Manager to new state (FIT) 
    	//
    }


}
