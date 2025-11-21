package utez.edu.mx.server.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class HolaController {

    @GetMapping("/hola")
    public Map<String, String> getHolaMundo() {
        Map<String, String> response = new HashMap<>();
        response.put("mensaje", "Hola Mundo");
        return response;
    }
}
