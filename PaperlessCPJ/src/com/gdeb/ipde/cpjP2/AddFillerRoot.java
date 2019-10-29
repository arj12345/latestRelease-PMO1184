package com.gdeb.ipde.cpjP2;

public class AddFillerRoot extends CPJP2State {
	
	public AddFillerRoot() {
		//Check prevs.  If this list contains AddFillerRoot, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 

	}
	
	//Save any values that came from the client.  
	// Do we allow incomplete saves or wait until completely populated
	private void saveAddFillerRootFields(String args) {
		// TODO Auto-generated method stub
		
	}

	@Override
    public void sign(String arg) {
		//1. Validate AddFillerRoot data
		//2. Get new state from transition rules table based on arg 
		//3. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
 
    }


}
