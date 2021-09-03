package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.RoutingPK;
import com.gdeb.pplscpj.db.model.RoutingsDB;
import java.math.BigDecimal;

import javax.persistence.Column;

public class RoutingJson {
	
	private RoutingPK id;
	private String displayName;
	private BigDecimal routingOrder;
	private BigDecimal routingOrderSecondary;
	
	public RoutingJson(Routing jpa) {
		this.id = jpa.getId();
		this.displayName = jpa.getDisplayName();
		this.routingOrder = jpa.getRoutingOrder();
		this.routingOrderSecondary = jpa.getRoutingOrderSecondary();
		
	}

	public RoutingPK getId() {
		return id;
	}

	public void setId(RoutingPK id) {
		this.id = id;
	}

	public String getDisplayName() {
		return displayName;
	}

	public void setDisplayName(String displayName) {
		this.displayName = displayName;
	}

	public BigDecimal getRoutingOrder() {
		return routingOrder;
	}

	public void setRoutingOrder(BigDecimal routingOrder) {
		this.routingOrder = routingOrder;
	}

	public BigDecimal getRoutingOrderSecondary() {
		return routingOrderSecondary;
	}

	public void setRoutingOrderSecondary(BigDecimal routingOrderSecondary) {
		this.routingOrderSecondary = routingOrderSecondary;
	}

	


}
