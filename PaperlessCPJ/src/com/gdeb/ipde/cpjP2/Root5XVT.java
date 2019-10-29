package com.gdeb.ipde.cpjP2;

public class Root5XVT extends CPJP2State {
	
	public Root5XVT() {
		//Check prevs.  If this list contains Root5XVT, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 		
	}
	

	@Override
    public void sign(String arg) {
		//1. Verify signer
		//2. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
 
    }

}
