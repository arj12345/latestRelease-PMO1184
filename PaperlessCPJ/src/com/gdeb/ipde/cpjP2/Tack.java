package com.gdeb.ipde.cpjP2;

public class Tack extends CPJP2State {

	public Tack() {

	}
	
	//KEITH- is this method required or does this happen externally in AWPPSS?
	//Do we need CPJ to take actions on the Tack check Technique Weld Sheet?  (if so applies to previous routing as well

	private void saveTackFillerMaterialValues() {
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

    @Override
    public boolean prev() {
          // TODO Auto-generated method stub
          return false;
    }

}
