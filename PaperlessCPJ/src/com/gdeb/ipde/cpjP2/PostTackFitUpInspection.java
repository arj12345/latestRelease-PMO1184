package com.gdeb.ipde.cpjP2;

public class PostTackFitUpInspection extends CPJP2State {


	public PostTackFitUpInspection() {
		//Check prevs.  If this list contains PostTackFitUpInspection, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 

	}
	
	//Save any values that came from the client.  
	// Do we allow incomplete saves or wait until completely populated
	private void saveBuddyCheckFields(String args) {
		// TODO Auto-generated method stub
		
	}

	//KEITH- any sign quals?
	@Override
    public void sign(String arg) {
		//1. Validate BuddyCheck data
		//2. Get new state from transition rules table based on arg 
		//3. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
 
    }



}
