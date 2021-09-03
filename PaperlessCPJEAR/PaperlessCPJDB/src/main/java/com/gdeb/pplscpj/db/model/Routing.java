package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.math.BigDecimal;


/**
 * The persistent class for the ROUTINGS database table.
 * 
 */
@Entity
@Table(name="ROUTINGS", schema="PPLSCPJ")
@NamedQuery(name="Routing.findAll", query="SELECT r FROM Routing r")
public class Routing implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private RoutingPK id;

	@Column(name="DISPLAY_NAME")
	private String displayName;

	@Column(name="ROUTING_ORDER")
	private BigDecimal routingOrder;

	@Column(name="ROUTING_ORDER_SECONDARY")
	private BigDecimal routingOrderSecondary;

	public Routing() {
	}

	public RoutingPK getId() {
		return this.id;
	}

	public void setId(RoutingPK id) {
		this.id = id;
	}

	public String getDisplayName() {
		return this.displayName;
	}

	public void setDisplayName(String displayName) {
		this.displayName = displayName;
	}

	public BigDecimal getRoutingOrder() {
		return this.routingOrder;
	}

	public void setRoutingOrder(BigDecimal routingOrder) {
		this.routingOrder = routingOrder;
	}

	public BigDecimal getRoutingOrderSecondary() {
		return this.routingOrderSecondary;
	}

	public void setRoutingOrderSecondary(BigDecimal routingOrderSecondary) {
		this.routingOrderSecondary = routingOrderSecondary;
	}

}