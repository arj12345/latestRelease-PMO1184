package com.gdeb.ipde.cpjP2;

public class ConsumableInsert extends CPJP2State {

	public ConsumableInsert() {
		//Check prevs.  If this list contains ConsumableInsert, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 
	}
	
	//Save any values that came from the client.  
	// Do we allow incomplete saves or wait until completely populated
	private void saveCIFields(String args) {
		// TODO Auto-generated method stub
		
	}

	
	@Override
    public void sign(String arg) {
		//1. verifyQuals
		//2. Validate CIState data
		//3. Get new state from transition rules table based on arg 
		//4. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
    	// 1. One Transaction- Mark previous routing (FIT) as erroneous and Update CpjP2Manager to new state (FIT) 
    	//
    }

}
