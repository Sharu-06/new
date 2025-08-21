
package com.examly.springapp.dto;

import jakarta.validation.constraints.*;

public class UpdateTicketStatusRequest {

    @NotBlank
    private String status;

    private String comment;

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}