package com.gdeb.ipde.cpjP2;

public class WeldFinal extends CPJP2State {
	
	public WeldFinal() {
		//Check prevs.  If this list contains WeldFinal, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 
	}
	
	//Save any values that came from the client.  
	// Do we allow incomplete saves or wait until completely populated
	private void saveWeldFinalFields(String args) {
		// TODO Auto-generated method stub
		
	}

	@Override
    public void sign(String arg) {
		//1. Validate WeldFinal data
		//2. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
 
    }

}
