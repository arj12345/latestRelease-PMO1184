package com.gdeb.pplscpj.backend.transaction;

import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonPrimitive;

public class SimpleResponse {
	
	private boolean success;
	private String message;
	private JsonElement data;

	public SimpleResponse(boolean success, String message, boolean data){
		this.success = success;
		this.message = message;
		this.data = new JsonPrimitive(data);
	}
	
	public SimpleResponse(boolean success, String message){
		this.success = success;
		this.message = message;
		this.data = null;
	}
	
	public SimpleResponse(boolean success, String message, JsonElement json) {
		this.success = success;
		this.message = message;
		this.data = json;
	}

	public JsonObject generateJson(){
		JsonObject output = new JsonObject();
		output.addProperty("success", success);
		output.addProperty("message", message);
		output.add("data", data);
		
		return output;
	}

	public boolean isSuccess() {
		return success;
	}

	public void setSuccess(boolean success) {
		this.success = success;
	}

	public String getMessage() {
		return message;
	}

	public void setMessage(String message) {
		this.message = message;
	}

	public JsonElement getData() {
		return data;
	}

	public void setData(JsonElement data) {
		this.data = data;
	}

}
