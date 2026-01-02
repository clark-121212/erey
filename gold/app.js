// Google Drive API Configuration
const CLIENT_ID = '6777352096-60fcotdtvcvmlqq1ta6evva52cqsis8r.apps.googleusercontent.com';
const API_KEY = 'AIzaSyCtR_JrYJzL7J00yevGzpMjrbtXz0OYgqo';
const SCOPES = 'https://www.googleapis.com/auth/drive';

// Global variables
let gapi_loaded = false;
let user_authenticated = false;
let current_folder_id = null;
let current_video_id = null;

// Initialize
window.addEventListener('load', initializeApp);

function initializeApp() {
    loadGoogleAPI();
}

function loadGoogleAPI() {
    console.log('🔄 Loading Google API...');
    gapi.load('client:auth2', initializeGoogleAuth);
}

function initializeGoogleAuth() {
    console.log('✅ Google Auth library loaded');
    console.log('Client ID:', CLIENT_ID);
    console.log('API Key:', API_KEY);
    console.log('Initializing with DiscoveryDocs...');
    
    gapi.client.init({
        apiKey: API_KEY,
        clientId: CLIENT_ID,
        scope: SCOPES,
        discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest']
    }).then(() => {
        console.log('✅ GAPI Client initialized successfully');
        gapi_loaded = true;
        const auth_instance = gapi.auth2.getAuthInstance();
        
        if (!auth_instance) {
            console.error('❌ Auth instance is null');
            showError('Authentication failed to initialize. Check your credentials.');
            return;
        }
        
        // Listen for auth state changes
        auth_instance.isSignedIn.listen(updateAuthStatus);
        
        // Check initial auth status
        updateAuthStatus(auth_instance.isSignedIn.get());
        
        // Setup event listeners
        setupEventListeners();
    }).catch(error => {
        console.error('❌ FULL Error initializing Google API:');
        console.error('Error object:', error);
        console.error('Error message:', error.error || error.message || JSON.stringify(error));
        showError('Failed to initialize Google API. See console for error details (F12).');
    });
}

function updateAuthStatus(is_signed_in) {
    user_authenticated = is_signed_in;
    const auth_btn = document.getElementById('authBtn');
    const logout_btn = document.getElementById('logoutBtn');
    const user_email = document.getElementById('userEmail');
    const upload_section = document.getElementById('uploadSection');
    const videos_section = document.getElementById('videosSection');
    const auth_required = document.getElementById('authRequired');

    if (is_signed_in) {
        // User is logged in
        const current_user = gapi.auth2.getAuthInstance().currentUser.get();
        const profile = current_user.getBasicProfile();
        
        auth_btn.style.display = 'none';
        logout_btn.style.display = 'inline-block';
        user_email.textContent = 'Logged in as: ' + profile.getEmail();
        upload_section.style.display = 'block';
        videos_section.style.display = 'block';
        auth_required.style.display = 'none';
        
        // Load videos
        loadVideos();
    } else {
        // User is not logged in
        auth_btn.style.display = 'inline-block';
        logout_btn.style.display = 'none';
        user_email.textContent = '';
        upload_section.style.display = 'none';
        videos_section.style.display = 'none';
        auth_required.style.display = 'block';
        
        // Clear video list
        document.getElementById('videoList').innerHTML = '<p class="loading">Please login to view videos</p>';
    }
}

function setupEventListeners() {
    // Auth buttons
    document.getElementById('authBtn').addEventListener('click', handleLogin);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Upload area
    const upload_area = document.getElementById('uploadArea');
    const file_input = document.getElementById('fileInput');
    
    upload_area.addEventListener('click', () => file_input.click());
    upload_area.addEventListener('dragover', handleDragOver);
    upload_area.addEventListener('dragleave', handleDragLeave);
    upload_area.addEventListener('drop', handleDrop);
    
    file_input.addEventListener('change', handleFileSelect);

    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', loadVideos);

    // Modal
    const modal = document.getElementById('videoModal');
    const close_btn = document.querySelector('.close');
    const delete_btn = document.getElementById('deleteBtn');
    
    close_btn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.getElementById('videoPlayer').pause();
    });
    
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.getElementById('videoPlayer').pause();
        }
    });
    
    delete_btn.addEventListener('click', deleteCurrentVideo);
}

function handleLogin() {
    console.log('🔐 Login button clicked');
    const auth_instance = gapi.auth2.getAuthInstance();
    if (!auth_instance) {
        console.error('❌ Auth instance not available');
        showError('Auth not initialized. Refresh page and try again.');
        return;
    }
    console.log('🔐 Signing in...');
    auth_instance.signIn().catch(error => {
        console.error('❌ Sign-in error:', error);
        showError('Login failed: ' + error.error);
    });
}

function handleLogout() {
    const auth_instance = gapi.auth2.getAuthInstance();
    auth_instance.signOut();
}

// Upload handling
function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('uploadArea').classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('uploadArea').classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('uploadArea').classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        uploadVideo(files[0]);
    }
}

function handleFileSelect(e) {
    const files = e.target.files;
    if (files.length > 0) {
        uploadVideo(files[0]);
    }
}

function uploadVideo(file) {
    if (!file.type.startsWith('video/')) {
        showError('Please select a video file');
        return;
    }

    // Check file size (limit to 100MB for this example)
    const max_size = 100 * 1024 * 1024;
    if (file.size > max_size) {
        showError('File size exceeds 100MB limit');
        return;
    }

    const progress_bar = document.getElementById('uploadProgress');
    const progress_fill = document.getElementById('progressFill');
    const status_text = document.getElementById('uploadStatus');
    
    progress_bar.style.display = 'block';
    status_text.classList.remove('success', 'error');
    status_text.classList.add('info');
    status_text.textContent = 'Uploading...';

    const reader = new FileReader();
    reader.onload = (e) => {
        const file_data = e.target.result;
        
        const metadata = {
            name: file.name,
            mimeType: file.type
        };

        const upload_request = gapi.client.drive.files.create({
            resource: metadata,
            media: {
                mimeType: file.type,
                body: new Blob([file_data], { type: file.type })
            },
            fields: 'id, name, size, mimeType, webViewLink'
        });

        upload_request.then(
            (response) => {
                progress_bar.style.display = 'none';
                progress_fill.style.width = '0%';
                status_text.classList.remove('info', 'error');
                status_text.classList.add('success');
                status_text.textContent = '✅ Video uploaded successfully!';
                
                // Clear input
                document.getElementById('fileInput').value = '';
                
                // Reload videos
                setTimeout(loadVideos, 1000);
            },
            (error) => {
                progress_bar.style.display = 'none';
                progress_fill.style.width = '0%';
                console.error('Upload error:', error);
                showError('Upload failed: ' + error.result.error.message);
            }
        );
    };
    
    reader.onerror = () => {
        showError('Error reading file');
    };
    
    reader.readAsArrayBuffer(file);
}

// Load videos from Google Drive
function loadVideos() {
    const video_list = document.getElementById('videoList');
    video_list.innerHTML = '<p class="loading">Loading videos...</p>';

    const query = "mimeType contains 'video/' and trashed=false";
    const request = gapi.client.drive.files.list({
        q: query,
        spaces: 'drive',
        fields: 'files(id, name, size, mimeType, webContentLink, webViewLink, createdTime)',
        pageSize: 50,
        orderBy: 'createdTime desc'
    });

    request.then(
        (response) => {
            const files = response.result.files;
            
            if (files && files.length > 0) {
                video_list.innerHTML = '';
                files.forEach(file => {
                    const card = createVideoCard(file);
                    video_list.appendChild(card);
                });
            } else {
                video_list.innerHTML = '<p class="loading">No videos found. Upload one to get started!</p>';
            }
        },
        (error) => {
            console.error('Error loading videos:', error);
            video_list.innerHTML = '<p class="loading">Error loading videos. Please try again.</p>';
        }
    );
}

function createVideoCard(file) {
    const card = document.createElement('div');
    card.className = 'video-card';
    
    const size_mb = (file.size / (1024 * 1024)).toFixed(2);
    
    card.innerHTML = `
        <div class="video-thumbnail">🎬</div>
        <div class="video-info">
            <div class="video-name" title="${file.name}">${file.name}</div>
            <div class="video-size">${size_mb} MB</div>
            <div class="video-actions">
                <button class="btn-play" data-file-id="${file.id}" data-file-name="${file.name}">▶ Play</button>
                <button class="btn-delete" data-file-id="${file.id}">🗑️ Delete</button>
            </div>
        </div>
    `;

    // Play button
    card.querySelector('.btn-play').addEventListener('click', (e) => {
        e.stopPropagation();
        playVideo(file.id, file.name, file.webContentLink);
    });

    // Delete button
    card.querySelector('.btn-delete').addEventListener('click', (e) => {
        e.stopPropagation();
        if (confirm('Sigurado ka bang gusto mong i-delete ang video na ito?')) {
            deleteVideo(file.id);
        }
    });

    return card;
}

function playVideo(file_id, file_name, web_content_link) {
    current_video_id = file_id;
    const modal = document.getElementById('videoModal');
    const video_player = document.getElementById('videoPlayer');
    const modal_title = document.getElementById('modalTitle');
    const download_btn = document.getElementById('downloadBtn');

    modal_title.textContent = file_name;
    video_player.src = web_content_link + '&export=download';
    download_btn.href = web_content_link + '&export=download';
    download_btn.download = file_name;

    modal.style.display = 'block';
}

function deleteCurrentVideo() {
    if (current_video_id) {
        const modal = document.getElementById('videoModal');
        modal.style.display = 'none';
        deleteVideo(current_video_id);
    }
}

function deleteVideo(file_id) {
    const request = gapi.client.drive.files.delete({
        fileId: file_id
    });

    request.then(
        () => {
            showSuccess('Video deleted successfully!');
            loadVideos();
        },
        (error) => {
            console.error('Error deleting video:', error);
            showError('Error deleting video: ' + error.result.error.message);
        }
    );
}

// Helper functions
function showError(message) {
    const status_text = document.getElementById('uploadStatus');
    status_text.classList.remove('success', 'info');
    status_text.classList.add('error');
    status_text.textContent = '❌ ' + message;
    status_text.style.display = 'block';
}

function showSuccess(message) {
    const status_text = document.getElementById('uploadStatus');
    status_text.classList.remove('error', 'info');
    status_text.classList.add('success');
    status_text.textContent = '✅ ' + message;
    status_text.style.display = 'block';
}
