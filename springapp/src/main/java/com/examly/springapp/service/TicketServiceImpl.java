package com.examly.springapp.service;

import com.examly.springapp.dto.*;
import com.examly.springapp.model.Ticket;
import java.util.List;

public interface TicketServiceImpl {
    Ticket createTicket(CreateTicketRequest request);
    List<Ticket> getAllTickets();
    Ticket getTicketById(Long id);
    Ticket updateTicketStatus(Long id, UpdateTicketStatusRequest request);
}