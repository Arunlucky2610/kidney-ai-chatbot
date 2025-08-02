package com.cmr.hospital;

import java.util.HashMap;
import java.util.Map;
import java.util.regex.Pattern;
import java.util.regex.Matcher;

public class ChatBot {
    private final Map<String, String> responses;
    private final Map<String, String> departments;
    private final Map<String, String> doctors;
    private final Map<String, String> appointments;
    private final Map<String, String> insurance;
    private final Map<String, String> billing;
    private final Map<String, String> emergency;
    private final Map<String, String> visitingHours;
    private final Map<String, String> location;
    private final Map<String, String> parking;
    private final Map<String, String> facilities;
    private final Map<String, String> specialties;
    private final Map<String, String> telemedicine;
    private final Map<String, String> covid19;
    private final Map<String, String> feedback;
    private final Map<String, String> careers;
    private final Map<String, String> research;
    private final Map<String, String> education;
    private final Map<String, String> community;
    private final Map<String, String> contact;
    private final Map<String, String> socialMedia;
    private final Map<String, String> news;
    private final Map<String, String> events;
    private final Map<String, String> volunteer;
    private final Map<String, String> donate;
    private final Map<String, String> partnerships;
    private final Map<String, String> awards;
    private final Map<String, String> testimonials;
    private final Map<String, String> faq;
    private final Map<String, String> privacy;
    private final Map<String, String> terms;
    private final Map<String, String> accessibility;
    private final Map<String, String> sitemap;

    public ChatBot() {
        responses = new HashMap<>();
        departments = new HashMap<>();
        doctors = new HashMap<>();
        appointments = new HashMap<>();
        insurance = new HashMap<>();
        billing = new HashMap<>();
        emergency = new HashMap<>();
        visitingHours = new HashMap<>();
        location = new HashMap<>();
        parking = new HashMap<>();
        facilities = new HashMap<>();
        specialties = new HashMap<>();
        telemedicine = new HashMap<>();
        covid19 = new HashMap<>();
        feedback = new HashMap<>();
        careers = new HashMap<>();
        research = new HashMap<>();
        education = new HashMap<>();
        community = new HashMap<>();
        contact = new HashMap<>();
        socialMedia = new HashMap<>();
        news = new HashMap<>();
        events = new HashMap<>();
        volunteer = new HashMap<>();
        donate = new HashMap<>();
        partnerships = new HashMap<>();
        awards = new HashMap<>();
        testimonials = new HashMap<>();
        faq = new HashMap<>();
        privacy = new HashMap<>();
        terms = new HashMap<>();
        accessibility = new HashMap<>();
        sitemap = new HashMap<>();

        initializeResponses();
    }

    private void initializeResponses() {
        // Initialize all response maps with their respective responses
        // This would be a very long method with all the responses from the Python code
        // I'll show a few examples here:

        responses.put("greeting", "Hello! I'm the CMR Hospital chatbot. How can I assist you today?");
        responses.put("farewell", "Thank you for chatting with us. Take care!");
        responses.put("thanks", "You're welcome! Is there anything else I can help you with?");
        responses.put("default", "I apologize, but I'm not sure I understand. Could you please rephrase that?");
        
        departments.put("cardiology", "Our Cardiology department provides comprehensive heart care services...");
        departments.put("orthopedics", "The Orthopedics department specializes in bone and joint care...");
        // Add more department responses...

        doctors.put("list", "Here are our specialists:\n1. Dr. Smith - Cardiologist\n2. Dr. Johnson - Orthopedist\n...");
        doctors.put("find", "To find a specific doctor, please provide their name or specialty...");
        // Add more doctor responses...

        // Initialize other response maps similarly...
    }

    public String getResponse(String userInput) {
        String input = userInput.toLowerCase().trim();
        
        // Check for greetings
        if (matchesPattern(input, "^(hi|hello|hey|greetings|good morning|good afternoon|good evening)")) {
            return responses.get("greeting");
        }
        
        // Check for farewells
        if (matchesPattern(input, "^(bye|goodbye|see you|take care|farewell)")) {
            return responses.get("farewell");
        }
        
        // Check for thanks
        if (matchesPattern(input, "^(thanks|thank you|appreciate it|grateful)")) {
            return responses.get("thanks");
        }
        
        // Check for department inquiries
        if (input.contains("department")) {
            for (Map.Entry<String, String> entry : departments.entrySet()) {
                if (input.contains(entry.getKey())) {
                    return entry.getValue();
                }
            }
        }
        
        // Check for doctor inquiries
        if (input.contains("doctor") || input.contains("specialist")) {
            if (input.contains("list")) {
                return doctors.get("list");
            } else if (input.contains("find")) {
                return doctors.get("find");
            }
        }
        
        // Add more response logic here...
        
        return responses.get("default");
    }

    private boolean matchesPattern(String input, String pattern) {
        Pattern p = Pattern.compile(pattern);
        Matcher m = p.matcher(input);
        return m.matches();
    }
} 