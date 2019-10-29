package com.gdeb.ipde.cpjP2;

public class InspectionNDTRoot extends CPJP2State {
	
	public InspectionNDTRoot() {
		//Check prevs.  If this list contains InspectionNDTRoot, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 
	
	}
	

	private void saveInspectionNDTRootComments(String args) {
		// Save comments and drop down reason that come from kick or partial sign
		
	}


	//How do we handle kick but no VT, which continues same routing?  Is this kick or sign method?
	//Also, partial sign captured
	@Override
    public void sign(String arg) {
		//1. verifyQuals
		//2. Validate InspectionNDTRoot data
		//3. Get new state from transition rules table based on arg 
		//4. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }

	//THis is the kick that requires VT
    public void signRootKick(String arg) {
		//1. verifyQuals
		//2. Get new state from transition rules table based on arg (only if we include both VT scenarios)
		//3. One Transaction- Update CpjP2Manager to new state and Save signature 
    }
	
    @Override
    public void unsign() {
 
    }

}
