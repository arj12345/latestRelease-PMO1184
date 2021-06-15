package com.gdeb.pplscpj.backend.json;

public class KafkaMessageRequestJson {

	String id;
	String badge;
	String xref;
	String sequence;
	String event_category;
	String event_code;
	String event_details;
	String foreman_code;
	String department;
	String supervisor_badge;
	String lead_trade;
	String ship;
	String work_order;
	String item_designator_type;
	String item_designator;
	String creator;
	String created;
	
	public KafkaMessageRequestJson() {
		
	}
	
	public KafkaMessageRequestJson(String id, String badge, String xref, String sequence, String event_category, String event_code, String event_details,
			String foreman_code, String department, String supervisor_badge, String lead_trade, String ship, String work_order, String item_designator_type,
			String item_designator, String creator, String created) {
		this.id = id;
		this.badge = badge;
		this.xref = xref;
		this.sequence = sequence;
		this.event_category = event_category;
		this.event_code = event_code;
		this.event_details = event_details;
		this.foreman_code = foreman_code;
		this.department = department;
		this.supervisor_badge = supervisor_badge;
		this.lead_trade = lead_trade;
		this.ship = ship;
		this.work_order = work_order;
		this.item_designator_type = item_designator_type;
		this.item_designator = item_designator;
		this.creator = creator;
		this.created = created;
		
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getBadge() {
		return badge;
	}

	public void setBadge(String badge) {
		this.badge = badge;
	}

	public String getXref() {
		return xref;
	}

	public void setXref(String xref) {
		this.xref = xref;
	}

	public String getSequence() {
		return sequence;
	}

	public void setSequence(String sequence) {
		this.sequence = sequence;
	}

	public String getEvent_category() {
		return event_category;
	}

	public void setEvent_category(String event_category) {
		this.event_category = event_category;
	}

	public String getEvent_code() {
		return event_code;
	}

	public void setEvent_code(String event_code) {
		this.event_code = event_code;
	}

	public String getEvent_details() {
		return event_details;
	}

	public void setEvent_details(String event_details) {
		this.event_details = event_details;
	}

	public String getForeman_code() {
		return foreman_code;
	}

	public void setForeman_code(String foreman_code) {
		this.foreman_code = foreman_code;
	}

	public String getDepartment() {
		return department;
	}

	public void setDepartment(String department) {
		this.department = department;
	}

	public String getSupervisor_badge() {
		return supervisor_badge;
	}

	public void setSupervisor_badge(String supervisor_badge) {
		this.supervisor_badge = supervisor_badge;
	}

	public String getLead_trade() {
		return lead_trade;
	}

	public void setLead_trade(String lead_trade) {
		this.lead_trade = lead_trade;
	}

	public String getShip() {
		return ship;
	}

	public void setShip(String ship) {
		this.ship = ship;
	}

	public String getWork_order() {
		return work_order;
	}

	public void setWork_order(String work_order) {
		this.work_order = work_order;
	}

	public String getItem_designator_type() {
		return item_designator_type;
	}

	public void setItem_designator_type(String item_designator_type) {
		this.item_designator_type = item_designator_type;
	}

	public String getItem_designator() {
		return item_designator;
	}

	public void setItem_designator(String item_designator) {
		this.item_designator = item_designator;
	}

	public String getCreator() {
		return creator;
	}

	public void setCreator(String creator) {
		this.creator = creator;
	}

	public String getCreated() {
		return created;
	}

	public void setCreated(String created) {
		this.created = created;
	}
}
