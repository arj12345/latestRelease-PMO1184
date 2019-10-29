package com.gdeb.ipde.cpjP2;

import java.util.HashMap;

public class Fit extends CPJP2State {

	public Fit() {
		//Check prevs.  If this list contains Fit, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 
	}
	
	//Save any values that came from the client.  
	// Do we allow incomplete saves or wait until completely populated
	private void saveFitFields(String args) {
		// TODO Auto-generated method stub
		
	}
	
	@Override
    public void sign(String arg) {
		//1. verifyQuals
		//2. Validate FitState data
		//3. Get new state from transition rules table based on arg 
		//4. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
    	// NA for FIT.  Cannot unsign intial state
    }


}
