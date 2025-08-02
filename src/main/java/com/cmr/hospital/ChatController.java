package com.cmr.hospital;

import javafx.fxml.FXML;
import javafx.scene.control.TextArea;
import javafx.scene.control.TextField;
import javafx.scene.input.KeyCode;
import javafx.scene.input.KeyEvent;
import javafx.scene.layout.VBox;
import javafx.scene.text.Text;
import javafx.scene.text.TextFlow;
import javafx.scene.paint.Color;
import javafx.scene.control.ScrollPane;
import javafx.scene.layout.HBox;
import javafx.scene.layout.Priority;
import javafx.scene.control.Button;
import javafx.scene.layout.Region;
import javafx.geometry.Insets;
import javafx.geometry.Pos;

import java.util.ArrayList;
import java.util.List;

public class ChatController {
    @FXML
    private VBox chatContainer;
    @FXML
    private TextField messageInput;
    @FXML
    private ScrollPane scrollPane;
    @FXML
    private Button sendButton;

    private List<Message> chatHistory = new ArrayList<>();
    private ChatBot chatBot;

    @FXML
    public void initialize() {
        chatBot = new ChatBot();
        setupEventHandlers();
    }

    private void setupEventHandlers() {
        sendButton.setOnAction(e -> sendMessage());
        messageInput.setOnKeyPressed(e -> {
            if (e.getCode() == KeyCode.ENTER) {
                sendMessage();
            }
        });
    }

    private void sendMessage() {
        String message = messageInput.getText().trim();
        if (!message.isEmpty()) {
            addMessage(message, true);
            String response = chatBot.getResponse(message);
            addMessage(response, false);
            messageInput.clear();
            scrollToBottom();
        }
    }

    private void addMessage(String text, boolean isUser) {
        HBox messageBox = new HBox(10);
        messageBox.setAlignment(isUser ? Pos.CENTER_RIGHT : Pos.CENTER_LEFT);
        messageBox.setPadding(new Insets(5));

        TextFlow textFlow = new TextFlow();
        Text messageText = new Text(text);
        messageText.setFill(isUser ? Color.WHITE : Color.BLACK);
        textFlow.getChildren().add(messageText);

        Region spacer = new Region();
        HBox.setHgrow(spacer, Priority.ALWAYS);

        if (isUser) {
            messageBox.getChildren().addAll(spacer, textFlow);
        } else {
            messageBox.getChildren().addAll(textFlow, spacer);
        }

        chatContainer.getChildren().add(messageBox);
        chatHistory.add(new Message(text, isUser));
    }

    private void scrollToBottom() {
        scrollPane.setVvalue(1.0);
    }

    private static class Message {
        String text;
        boolean isUser;

        Message(String text, boolean isUser) {
            this.text = text;
            this.isUser = isUser;
        }
    }
} 