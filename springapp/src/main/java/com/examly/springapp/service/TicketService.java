package com.examly.springapp.service;

import com.examly.springapp.dto.CreateTicketRequest;
import com.examly.springapp.dto.UpdateTicketStatusRequest;
import com.examly.springapp.model.*;
import com.examly.springapp.repository.TicketRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TicketService {
    @Autowired
    private TicketRepository ticketRepository;

    public Ticket createTicket(CreateTicketRequest req) {
        Ticket ticket = new Ticket();
        ticket.setTitle(req.getTitle());
        ticket.setDescription(req.getDescription());
        ticket.setPriority(TicketPriority.valueOf(req.getPriority()));
        ticket.setCategory(TicketCategory.valueOf(req.getCategory()));
        ticket.setStatus(TicketStatus.OPEN);
        ticket.setReportedBy(req.getReportedBy());
        return ticketRepository.save(ticket);
    }

    public List<Ticket> getAllTickets() {
        return ticketRepository.findAll();
    }

    public Ticket getTicketById(Long id) {
        return ticketRepository.findById(id).orElseThrow(() -> new RuntimeException("Ticket not found"));
    }

    public Ticket updateStatus(Long id, UpdateTicketStatusRequest req) {
        Ticket ticket = ticketRepository.findById(id).orElseThrow(() -> new RuntimeException("Ticket not found"));
        try {
            ticket.setStatus(TicketStatus.valueOf(req.getStatus()));
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Status must be one of OPEN, IN_PROGRESS, CLOSED");
        }
        ticket.setComment(req.getComment());
        return ticketRepository.save(ticket);
    }
}
