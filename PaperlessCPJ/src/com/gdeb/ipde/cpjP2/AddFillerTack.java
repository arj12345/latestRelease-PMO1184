package com.gdeb.ipde.cpjP2;

public class AddFillerTack extends CPJP2State {

	public AddFillerTack() {
		//Check prevs.  If this list contains AddFillerTack, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 

	}
	

	private void saveAddFillerTackFields(String args) {
	// TODO Auto-generated method stub

	}

	
	@Override
    public void sign(String arg) {
		//1. Validate AddFillerTack data
		//2. Get new state from transition rules table based on arg
		//2. One Transaction- Update CpjP2Manager to new state and Save signature 
    }
	

	//What does undo look like for AddFillerTack?  Might be first layer, may be nth.
    @Override
    public void unsign() {
    	// 1. One Transaction- Mark previous routing as erroneous and Update CpjP2Manager to new state  
    	//
    }


}
