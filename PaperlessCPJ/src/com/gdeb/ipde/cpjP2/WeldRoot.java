package com.gdeb.ipde.cpjP2;

public class WeldRoot extends CPJP2State {
	
	public WeldRoot() {
		//Check prevs.  If this list contains WeldRoot, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 
	}
	
	//Save any values that came from the client.  
	// Do we allow incomplete saves or wait until completely populated
	private void saveWeldRootFields(String args) {
		// TODO Auto-generated method stub
		
	}
	//Ask Keith about this, consumable insert scenario is weird, we never sign for root weld
	@Override
    public void sign(String arg) {
		//1. Validate WeldRoot data
		//2. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
 
    }

}
