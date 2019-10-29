package com.gdeb.ipde.cpjP2;

public class WeldIntermediate extends CPJP2State {
	
	public WeldIntermediate() {
		//Check prevs.  If this list contains WeldIntermediate, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 	
	}
	
	//Save any values that came from the client.  
	// Do we allow incomplete saves or wait until completely populated
	private void saveWeldIntermediateFields(String args) {
		// TODO Auto-generated method stub
		
	}
	//Ask Keith about this, consumable insert scenario is weird, we never sign for root weld
	@Override
    public void sign(String arg) {
		//1. Validate WeldIntermediate data
		//2. Get new state from transition rules table based on arg 
		//3. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
 
    }

}
