package com.gdeb.ipde.cpjP2;

public class InspectionFinalVT extends CPJP2State {
	
	public InspectionFinalVT() {
		
	}
	
	//Save any values that came from the client.  
	// Do we allow incomplete saves or wait until completely populated
	private void saveInspectionFinalVTFields() {
		// TODO Auto-generated method stub
		
	}
 
	//CHECK HOW WE HANDLED PARTIALS AND KICKS IN InspectionNDTRoot
	@Override
    public void sign(String arg) {
		//1. verifyQuals
		//2. Validate InspectionFinalVT data
		//3. Get new state from transition rules table based on arg 
		//4. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	

    public void signFinalVTKick(String arg) {
		//1. verifyQuals
    	//2. Get new state from transition rules table based on arg (only if we include both weld/non weld scenarios)
		//3. One Transaction- Update CpjP2Manager to new state and Save signature 
    }
	
    @Override
    public void unsign() {
 
    }

    @Override
    public boolean prev() {
          // TODO Auto-generated method stub
          return false;
    }

}
